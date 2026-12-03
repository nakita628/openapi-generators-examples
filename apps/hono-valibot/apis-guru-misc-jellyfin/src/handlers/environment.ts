import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ValidatePathDtoSchema } from '../components'

export const environmentHandler = new Hono()
  .get('/Environment/DefaultDirectoryBrowser', (c) => { throw new Error('Not implemented') })
  .get(
    '/Environment/DirectoryContents',
    sValidator(
      'query',
      v.object({
        path: v.pipe(v.string(), v.description('The path.')),
        includeFiles: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'An optional filter to include or exclude files from the results. true/false.',
          ),
        ),
        includeDirectories: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'An optional filter to include or exclude folders from the results. true/false.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Environment/Drives', (c) => { throw new Error('Not implemented') })
  .get('/Environment/NetworkShares', (c) => { throw new Error('Not implemented') })
  .get(
    '/Environment/ParentPath',
    sValidator('query', v.object({ path: v.pipe(v.string(), v.description('The path.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/Environment/ValidatePath', sValidator('json', ValidatePathDtoSchema), (c) => { throw new Error('Not implemented') })
