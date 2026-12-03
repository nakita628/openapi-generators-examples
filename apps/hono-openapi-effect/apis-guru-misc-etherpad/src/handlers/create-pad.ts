import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const createPadHandler = new Hono()
  .get(
    '/createPad',
    describeRoute({
      description:
        'creates a new (non-group) pad. Note that if you need to create a group Pad, you should call createGroupPad',
      operationId: 'createPadUsingGET',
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
                      Schema.Struct({}).annotate({ jsonSchemaExamples: [null] }),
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
      tags: ['pad'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          padID: Schema.optionalKey(Schema.String),
          text: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createPad',
    describeRoute({
      description:
        'creates a new (non-group) pad. Note that if you need to create a group Pad, you should call createGroupPad',
      operationId: 'createPadUsingPOST',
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
                      Schema.Struct({}).annotate({ jsonSchemaExamples: [null] }),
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
      tags: ['pad'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          padID: Schema.optionalKey(Schema.String),
          text: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
