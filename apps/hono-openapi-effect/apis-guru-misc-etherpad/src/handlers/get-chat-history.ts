import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const getChatHistoryHandler = new Hono()
  .get(
    '/getChatHistory',
    describeRoute({
      operationId: 'getChatHistoryUsingGET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
                    ),
                    data: Schema.optionalKey(
                      Schema.Struct({
                        messages: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              text: Schema.optionalKey(Schema.String),
                              time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              userId: Schema.optionalKey(Schema.String),
                              userName: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['ok'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'ok (code 0)',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
                    ),
                    data: Schema.optionalKey(
                      Schema.Struct({}).annotate({ jsonSchemaExamples: [null] }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['error message'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'generic api error (code 1)',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [4] }),
                    ),
                    data: Schema.optionalKey(
                      Schema.Struct({}).annotate({ jsonSchemaExamples: [null] }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['no or wrong API key'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'no or wrong API key (code 4)',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
                    ),
                    data: Schema.optionalKey(
                      Schema.Struct({}).annotate({ jsonSchemaExamples: [null] }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['internal error'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'internal api error (code 2)',
        },
      },
      summary: 'returns the chat history',
      tags: ['pad'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          padID: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getChatHistory',
    describeRoute({
      operationId: 'getChatHistoryUsingPOST',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
                    ),
                    data: Schema.optionalKey(
                      Schema.Struct({
                        messages: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              text: Schema.optionalKey(Schema.String),
                              time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              userId: Schema.optionalKey(Schema.String),
                              userName: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['ok'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'ok (code 0)',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
                    ),
                    data: Schema.optionalKey(
                      Schema.Struct({}).annotate({ jsonSchemaExamples: [null] }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['error message'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'generic api error (code 1)',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [4] }),
                    ),
                    data: Schema.optionalKey(
                      Schema.Struct({}).annotate({ jsonSchemaExamples: [null] }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['no or wrong API key'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'no or wrong API key (code 4)',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
                    ),
                    data: Schema.optionalKey(
                      Schema.Struct({}).annotate({ jsonSchemaExamples: [null] }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['internal error'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'internal api error (code 2)',
        },
      },
      summary: 'returns the chat history',
      tags: ['pad'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          padID: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
