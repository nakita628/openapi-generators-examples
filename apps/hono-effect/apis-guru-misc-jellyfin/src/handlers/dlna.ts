import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeviceProfileSchema } from '../components'

export const dlnaHandler = new Hono()
  .get('/Dlna/ProfileInfos', (c) => { throw new Error('Not implemented') })
  .post(
    '/Dlna/Profiles',
    sValidator('json', Schema.toStandardSchemaV1(DeviceProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Dlna/Profiles/Default', (c) => { throw new Error('Not implemented') })
  .get(
    '/Dlna/Profiles/:profileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ profileId: Schema.String.annotate({ description: 'Profile Id.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/Profiles/:profileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ profileId: Schema.String.annotate({ description: 'Profile id.' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeviceProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Dlna/Profiles/:profileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ profileId: Schema.String.annotate({ description: 'Profile id.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/icons/:fileName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ fileName: Schema.String.annotate({ description: 'The icon filename.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ConnectionManager',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ConnectionManager/ConnectionManager',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ConnectionManager/ConnectionManager.xml',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/:serverId/ConnectionManager/Control',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ContentDirectory',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ContentDirectory/ContentDirectory',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/ContentDirectory/ContentDirectory.xml',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/:serverId/ContentDirectory/Control',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/MediaReceiverRegistrar',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Dlna/:serverId/MediaReceiverRegistrar/Control',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/MediaReceiverRegistrar/MediaReceiverRegistrar',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/MediaReceiverRegistrar/MediaReceiverRegistrar.xml',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/description',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/description.xml',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.String.annotate({ description: 'Server UUID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Dlna/:serverId/icons/:fileName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serverId: Schema.String.annotate({ description: 'Server UUID.' }),
          fileName: Schema.String.annotate({ description: 'The icon filename.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
