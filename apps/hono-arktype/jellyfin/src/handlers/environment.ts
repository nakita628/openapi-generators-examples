import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ValidatePathDtoSchema } from '../components'

export const environmentHandler = new Hono()
  .get('/Environment/DefaultDirectoryBrowser', (c) => { throw new Error('Not implemented') })
  .get(
    '/Environment/DirectoryContents',
    sValidator(
      'query',
      type({
        path: 'string',
        'includeFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeDirectories?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Environment/Drives', (c) => { throw new Error('Not implemented') })
  .get('/Environment/ParentPath', sValidator('query', type({ path: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/Environment/ValidatePath',
    sValidator('json', ValidatePathDtoSchema.describe('Validate path object.')),
    (c) => { throw new Error('Not implemented') },
  )
