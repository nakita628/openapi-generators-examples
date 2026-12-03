import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ChangeRequestSchema } from '../components'

export const changeRequestsHandler = new Hono()
  .get(
    '/changeRequests/:changeRequestId',
    describeRoute({
      description: 'Get a change request details',
      operationId: 'changeRequestDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('changeRequestDetails').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ rules: Schema.Array(ChangeRequestSchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Change requests information',
        },
      },
      summary: 'Get a change request details',
      tags: ['🧩 Change requests'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          changeRequestId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ description: 'Change request id', jsonSchemaExamples: [37] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/changeRequests/:changeRequestId',
    describeRoute({
      description: 'Update a change request',
      operationId: 'updateChangeRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('updateChangeRequest').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ rules: Schema.Array(ChangeRequestSchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Change requests information',
        },
      },
      summary: 'Update a request details',
      tags: ['🧩 Change requests'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          changeRequestId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ description: 'Change request id', jsonSchemaExamples: [37] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Change request description' }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Change request name' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/changeRequests/:changeRequestId',
    describeRoute({
      description: 'Refuse a change request',
      operationId: 'declineChangeRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('declineChangeRequest').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ rules: Schema.Array(ChangeRequestSchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Change requests information',
        },
      },
      summary: 'Decline a request details',
      tags: ['🧩 Change requests'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          changeRequestId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ description: 'Change request id', jsonSchemaExamples: [37] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/changeRequests/:changeRequestId/accept',
    describeRoute({
      description: 'Accept a change request',
      operationId: 'acceptChangeRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('acceptChangeRequest').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ rules: Schema.Array(ChangeRequestSchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Change requests information',
        },
      },
      summary: 'Accept a request details',
      tags: ['🧩 Change requests'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          changeRequestId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ description: 'Change request id', jsonSchemaExamples: [37] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Literals(['pending deployment', 'deployed']).annotate({
              description: 'New status of the change request',
              jsonSchemaExamples: ['deployed'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
