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
        path: z.string(),
        includeFiles: z.stringbool().default(false).exactOptional(),
        includeDirectories: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Environment/Drives', (c) => { throw new Error('Not implemented') })
  .get('/Environment/ParentPath', sValidator('query', z.object({ path: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/Environment/ValidatePath',
    sValidator('json', ValidatePathDtoSchema.meta({ description: 'Validate path object.' })),
    (c) => { throw new Error('Not implemented') },
  )
