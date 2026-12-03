import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const packagesHandler = new Hono()
  .get('/Packages', (c) => { throw new Error('Not implemented') })
  .post(
    '/Packages/Installed/:name',
    sValidator('param', type({ name: type('string').describe('Package name.') })),
    sValidator(
      'query',
      type({
        'assemblyGuid?': type('string.uuid | null').describe('GUID of the associated assembly.'),
        'version?': type('string | null').describe('Optional version. Defaults to latest version.'),
        'repositoryUrl?': type('string | null').describe(
          'Optional. Specify the repository to install from.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Packages/Installing/:packageId',
    sValidator('param', type({ packageId: type('string.uuid').describe('Installation Id.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Packages/:name',
    sValidator('param', type({ name: type('string').describe('The name of the package.') })),
    sValidator(
      'query',
      type({
        'assemblyGuid?': type('string.uuid | null').describe(
          'The GUID of the associated assembly.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
