import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const packagesHandler = new Hono()
  .get('/Packages', (c) => { throw new Error('Not implemented') })
  .post(
    '/Packages/Installed/:name',
    sValidator('param', v.object({ name: v.pipe(v.string(), v.description('Package name.')) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          assemblyGuid: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('GUID of the associated assembly.'),
          ),
          version: v.pipe(
            v.nullable(v.string()),
            v.description('Optional version. Defaults to latest version.'),
          ),
          repositoryUrl: v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Specify the repository to install from.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Packages/Installing/:packageId',
    sValidator(
      'param',
      v.object({
        packageId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Installation Id.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Packages/:name',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.description('The name of the package.')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          assemblyGuid: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('The GUID of the associated assembly.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
