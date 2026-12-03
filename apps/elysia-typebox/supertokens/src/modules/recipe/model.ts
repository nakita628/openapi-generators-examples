import { t, type UnwrapSchema } from 'elysia'
import {
  StatusOKSchema,
  TenantConfigSchema,
  TenantConfigV2Schema,
  TenantInputSchema,
  TenantInputV2Schema,
  UserIdSchema,
} from '../../components/schemas'

export const RecipeModel = {
  importTotpDeviceHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  importTotpDeviceBody: t.Object({
    userId: UserIdSchema,
    deviceName: t.Optional(t.String({ example: 'My Authy App' })),
    skew: t.Number({ example: 0 }),
    period: t.Number({ example: 30 }),
    secretKey: t.String({ example: 'BSWY3DPEMOWNFUWJLDIWNDNDPONBIUFG' }),
  }),
  importTotpDeviceResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      deviceName: t.Optional(t.String({ example: 'd1' })),
    }),
    t.Object({ status: t.Optional(t.Literal('DEVICE_ALREADY_EXISTS_ERROR')) }),
  ]),
  createOrUpdateConnectionURIDomainPUTHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  createOrUpdateConnectionURIDomainPUTBody: t.Intersect([
    t.Object({ connectionUriDomain: t.String({ example: 'core-1234.supertokens.io:3567' }) }),
    TenantInputSchema,
  ]),
  createOrUpdateConnectionURIDomainPUTResponse200: t.Object({
    status: StatusOKSchema,
    createdNew: t.Boolean(),
  }),
  createOrUpdateConnectionURIDomainV2PUTHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  createOrUpdateConnectionURIDomainV2PUTBody: t.Intersect([
    t.Object({ connectionUriDomain: t.String({ example: 'core-1234.supertokens.io:3567' }) }),
    TenantInputV2Schema,
  ]),
  createOrUpdateConnectionURIDomainV2PUTResponse200: t.Object({
    status: StatusOKSchema,
    createdNew: t.Boolean(),
  }),
  deleteConnectionUriDomainPOSTHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  deleteConnectionUriDomainPOSTBody: t.Object({
    connectionUriDomain: t.String({ example: 'core-1234.supertokens.io:3567' }),
  }),
  deleteConnectionUriDomainPOSTResponse200: t.Object({
    status: StatusOKSchema,
    didExist: t.Boolean(),
  }),
  connectionUriDomainListGETHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  connectionUriDomainListGETResponse200: t.Object({
    status: StatusOKSchema,
    connectionUriDomains: t.Array(
      t.Object({
        connectionUriDomain: t.Optional(t.String({ example: 'core-1234.supertokens.io:3567' })),
        apps: t.Optional(
          t.Array(
            t.Object({
              appId: t.Optional(t.String({ example: 'app1' })),
              tenants: t.Optional(t.Array(TenantConfigSchema)),
            }),
          ),
        ),
      }),
    ),
  }),
  connectionUriDomainListV2GETHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  connectionUriDomainListV2GETResponse200: t.Object({
    status: StatusOKSchema,
    connectionUriDomains: t.Array(
      t.Object({
        connectionUriDomain: t.Optional(t.String({ example: 'core-1234.supertokens.io:3567' })),
        apps: t.Optional(
          t.Array(
            t.Object({
              appId: t.Optional(t.String({ example: 'app1' })),
              tenants: t.Optional(t.Array(TenantConfigV2Schema)),
            }),
          ),
        ),
      }),
    ),
  }),
  createOrUpdateAppPUTHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  createOrUpdateAppPUTBody: t.Intersect([
    t.Object({ appId: t.String({ example: 'app1' }) }),
    TenantInputSchema,
  ]),
  createOrUpdateAppPUTResponse200: t.Object({ status: StatusOKSchema, createdNew: t.Boolean() }),
  createOrUpdateAppV2PUTHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  createOrUpdateAppV2PUTBody: t.Intersect([
    t.Object({ appId: t.String({ example: 'app1' }) }),
    TenantInputV2Schema,
  ]),
  createOrUpdateAppV2PUTResponse200: t.Object({ status: StatusOKSchema, createdNew: t.Boolean() }),
  deleteAppPOSTHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  deleteAppPOSTBody: t.Object({ appId: t.String({ example: 'app1' }) }),
  deleteAppPOSTResponse200: t.Object({ status: StatusOKSchema, didExist: t.Boolean() }),
  appListGETHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  appListGETResponse200: t.Object({
    status: StatusOKSchema,
    apps: t.Array(
      t.Object({
        appId: t.Optional(t.String({ example: 'app1' })),
        tenants: t.Optional(t.Array(TenantConfigSchema)),
      }),
    ),
  }),
  appListV2GETHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  appListV2GETResponse200: t.Object({
    status: StatusOKSchema,
    apps: t.Array(
      t.Object({
        appId: t.Optional(t.String({ example: 'app1' })),
        tenants: t.Optional(t.Array(TenantConfigV2Schema)),
      }),
    ),
  }),
} as const

export type RecipeModel = { [k in keyof typeof RecipeModel]: UnwrapSchema<(typeof RecipeModel)[k]> }
