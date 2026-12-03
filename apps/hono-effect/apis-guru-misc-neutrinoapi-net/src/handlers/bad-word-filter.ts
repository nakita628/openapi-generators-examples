import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const badWordFilterHandler = new Hono().post(
  '/bad-word-filter',
  sValidator(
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
