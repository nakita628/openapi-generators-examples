import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const updateUsernameHandler = new Hono().post(
  '/update_username',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { success: { value: { error_message: null, success: true } } },
          },
        },
        description: 'username successfully set',
      },
      '400': {
        content: {
          'application/json': {
            examples: {
              emptyString: {
                value: {
                  error_message: 'This username is not allowed. Please try another one.',
                  success: false,
                },
              },
              taken: {
                value: {
                  error_message: 'This username has already been taken by a different user.',
                  success: false,
                },
              },
            },
          },
        },
        description: 'invalid/taken username (eg empty string)',
      },
    },
    summary: 'edits username.',
  }),
  validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
