import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FileUploadSchema } from '../components'

export const fileHandler = new Hono()
  .post(
    '/file',
    sValidator(
      'query',
      v.partial(
        v.object({
          include_outline: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            file: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.file()),
            ),
          }),
        ),
        v.description('A pptx or xlsx object from which to start creation of a story'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/file/json',
    sValidator(
      'query',
      v.partial(
        v.object({
          include_outline: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', FileUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
