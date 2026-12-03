import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const questionsHandler = new Hono()
  .get(
    '/questions',
    describeRoute({
      description: '',
      operationId: 'List All Questions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      choices: [
                        { choice: 'Swift', votes: 2048 },
                        { choice: 'Python', votes: 1024 },
                        { choice: 'Objective-C', votes: 512 },
                        { choice: 'Ruby', votes: 256 },
                      ],
                      published_at: '2015-08-05T08:40:51.620Z',
                      question: 'Favourite programming language?',
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List All Questions',
      tags: [],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/questions',
    describeRoute({
      description:
        'You may create your own question using this action. It takes a JSON\nobject containing a question and a collection of answers in the\nform of choices.',
      operationId: 'Create a New Question',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    choices: [
                      { choice: 'Swift', votes: 0 },
                      { choice: 'Python', votes: 0 },
                      { choice: 'Objective-C', votes: 0 },
                      { choice: 'Ruby', votes: 0 },
                    ],
                    published_at: '2015-08-05T08:40:51.620Z',
                    question: 'Favourite programming language?',
                  },
                },
              },
            },
          },
          description: 'Created',
          headers: { Location: { schema: { type: 'string' } } },
        },
      },
      summary: 'Create a New Question',
      tags: [],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            choices: Type.Optional(Type.Array(Type.String())),
            question: Type.Optional(Type.String()),
          },
          {
            examples: [
              {
                choices: ['Swift', 'Python', 'Objective-C', 'Ruby'],
                question: 'Favourite programming language?',
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
