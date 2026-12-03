import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { APIErrorSchema, BadWordFilterResponseSchema } from '../components'

export const badWordFilterHandler = new Hono().post(
  '/bad-word-filter',
  describeRoute({
    deprecated: false,
    description: 'Detect bad words, swear words and profanity in a given text',
    operationId: 'BadWordFilter',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BadWordFilterResponseSchema)),
          },
        },
        description: '',
        headers: {},
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'Bad Word Filter',
    tags: ['Data Tools'],
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        catalog: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('strict')),
        ).annotate({
          description:
            "Which catalog of bad words to use, we currently maintain two bad word catalogs: <br> <ul> <li>strict - the largest database of bad words which includes profanity, obscenity, sexual, rude, cuss, dirty, swear and objectionable words and phrases. This catalog is suitable for environments of all ages including educational or children's content</li> <li>obscene - like the strict catalog but does not include any mild profanities, idiomatic phrases or words which are considered formal terminology. This catalog is suitable for adult environments where certain types of bad words are considered OK</li> </ul>",
        }),
        'censor-character': Schema.optionalKey(
          Schema.String.annotate({
            description: 'The character to use to censor out the bad words found',
          }),
        ),
        content: Schema.String.annotate({
          description:
            'The content to scan. This can be either a URL to load from, a file upload (multipart/form-data) or an HTML content string',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
