import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const getChatHeadHandler = new Hono()
  .get(
    '/getChatHead',
    describeRoute({
      operationId: 'getChatHeadUsingGET',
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
                        chatHead: Schema.optionalKey(
                          Schema.Struct({
                            text: Schema.optionalKey(Schema.String),
                            time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            userId: Schema.optionalKey(Schema.String),
                            userName: Schema.optionalKey(Schema.String),
                          }),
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
      summary: 'returns the chatHead (chat-message) of the pad',
      tags: ['pad'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getChatHead',
    describeRoute({
      operationId: 'getChatHeadUsingPOST',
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
                        chatHead: Schema.optionalKey(
                          Schema.Struct({
                            text: Schema.optionalKey(Schema.String),
                            time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            userId: Schema.optionalKey(Schema.String),
                            userName: Schema.optionalKey(Schema.String),
                          }),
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
      summary: 'returns the chatHead (chat-message) of the pad',
      tags: ['pad'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
