import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  WannabeEnvVarSchema,
  WannabeExternalPeerSchema,
  WannabeNetworkGroupSchema,
  Schema2Schema,
} from '../components'

export const v4Handler = new Hono()
  .get(
    '/v4/addon-providers/addon-matomo/addons/:matomoId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ matomoId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/addon-providers/addon-matomo/token/validate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ keycloakToken: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/addon-providers/config-provider/addons/:configurationProviderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ configurationProviderId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/addon-providers/config-provider/addons/:configurationProviderId/env',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ configurationProviderId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/addon-providers/config-provider/addons/:configurationProviderId/env',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ configurationProviderId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(WannabeEnvVarSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/networkgroups/organisations/:ownerId/networkgroups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(WannabeNetworkGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ownerId: Schema.String, networkGroupId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ownerId: Schema.String, networkGroupId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/external-peers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ownerId: Schema.String, networkGroupId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WannabeExternalPeerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/external-peers/:peerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          networkGroupId: Schema.String,
          peerId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ownerId: Schema.String, networkGroupId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ownerId: Schema.String, networkGroupId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members/:memberId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          networkGroupId: Schema.String,
          memberId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/members/:memberId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          networkGroupId: Schema.String,
          memberId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ownerId: Schema.String, networkGroupId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          networkGroupId: Schema.String,
          peerId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          networkGroupId: Schema.String,
          peerId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId/wireguard/configuration',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          networkGroupId: Schema.String,
          peerId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/peers/:peerId/wireguard/configuration/stream',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          networkGroupId: Schema.String,
          peerId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/networkgroups/organisations/:ownerId/networkgroups/:networkGroupId/stream',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ownerId: Schema.String, networkGroupId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
