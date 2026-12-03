import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ValidatePathDtoSchema } from '../components'

export const environmentHandler = new Hono()
  .get('/Environment/DefaultDirectoryBrowser', (c) => { throw new Error('Not implemented') })
  .get(
    '/Environment/DirectoryContents',
    sValidator(
      'query',
      z.object({
        path: z.string().meta({ description: 'The path.' }),
        includeFiles: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'An optional filter to include or exclude files from the results. true/false.',
          })
          .exactOptional(),
        includeDirectories: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'An optional filter to include or exclude folders from the results. true/false.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Environment/Drives', (c) => { throw new Error('Not implemented') })
  .get('/Environment/NetworkShares', (c) => { throw new Error('Not implemented') })
  .get(
    '/Environment/ParentPath',
    sValidator('query', z.object({ path: z.string().meta({ description: 'The path.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/Environment/ValidatePath', sValidator('json', ValidatePathDtoSchema), (c) => { throw new Error('Not implemented') })
