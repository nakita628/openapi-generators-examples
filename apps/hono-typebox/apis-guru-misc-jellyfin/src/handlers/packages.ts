import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const packagesHandler = new Hono()
  .get('/Packages', (c) => { throw new Error('Not implemented') })
  .post(
    '/Packages/Installed/:name',
    tbValidator('param', Type.Object({ name: Type.String({ description: 'Package name.' }) })),
    tbValidator(
      'query',
      Type.Object({
        assemblyGuid: Type.Optional(
          Type.Union([
            Type.String({ format: 'uuid', description: 'GUID of the associated assembly.' }),
            Type.Null(),
          ]),
        ),
        version: Type.Optional(
          Type.Union([
            Type.String({ description: 'Optional version. Defaults to latest version.' }),
            Type.Null(),
          ]),
        ),
        repositoryUrl: Type.Optional(
          Type.Union([
            Type.String({ description: 'Optional. Specify the repository to install from.' }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Packages/Installing/:packageId',
    tbValidator(
      'param',
      Type.Object({ packageId: Type.String({ format: 'uuid', description: 'Installation Id.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Packages/:name',
    tbValidator(
      'param',
      Type.Object({ name: Type.String({ description: 'The name of the package.' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        assemblyGuid: Type.Optional(
          Type.Union([
            Type.String({ format: 'uuid', description: 'The GUID of the associated assembly.' }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
