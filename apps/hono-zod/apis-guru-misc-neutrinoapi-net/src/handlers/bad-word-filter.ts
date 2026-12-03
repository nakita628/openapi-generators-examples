import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const badWordFilterHandler = new Hono().post(
  '/bad-word-filter',
  sValidator(
    'form',
    z.object({
      catalog: z
        .string()
        .default('strict')
        .meta({
          description:
            "Which catalog of bad words to use, we currently maintain two bad word catalogs: <br> <ul> <li>strict - the largest database of bad words which includes profanity, obscenity, sexual, rude, cuss, dirty, swear and objectionable words and phrases. This catalog is suitable for environments of all ages including educational or children's content</li> <li>obscene - like the strict catalog but does not include any mild profanities, idiomatic phrases or words which are considered formal terminology. This catalog is suitable for adult environments where certain types of bad words are considered OK</li> </ul>",
        })
        .exactOptional(),
      'censor-character': z
        .string()
        .meta({ description: 'The character to use to censor out the bad words found' })
        .exactOptional(),
      content: z
        .string()
        .meta({
          description:
            'The content to scan. This can be either a URL to load from, a file upload (multipart/form-data) or an HTML content string',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
