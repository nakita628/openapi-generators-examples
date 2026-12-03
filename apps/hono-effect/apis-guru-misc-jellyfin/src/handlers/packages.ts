import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const packagesHandler = new Hono()
  .get('/Packages', (c) => { throw new Error('Not implemented') })
  .post(
    '/Packages/Installed/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String.annotate({ description: 'Package name.' }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assemblyGuid: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'GUID of the associated assembly.',
            }),
          ),
          version: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional version. Defaults to latest version.',
            }),
          ),
          repositoryUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Specify the repository to install from.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          packageId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Installation Id.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Packages/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the package.' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assemblyGuid: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'The GUID of the associated assembly.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
