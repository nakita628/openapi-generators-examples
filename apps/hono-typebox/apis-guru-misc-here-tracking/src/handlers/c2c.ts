import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const c2cHandler = new Hono()
  .post(
    '/c2c/v4/callback',
    tbValidator('query', Type.Object({ apiKey: Type.String({ minLength: 1, maxLength: 100 }) })),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/c2c/v4/connectors',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          }),
        ),
        pageToken: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/c2c/v4/connectors',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          description: Type.Optional(
            Type.String({ maxLength: 200, description: 'Brief description of the connector.' }),
          ),
          driverId: Type.String({
            minLength: 1,
            maxLength: 50,
            description: 'Identifier of the driver to be used with this connector.',
          }),
          enabled: Type.Boolean({
            description:
              'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
          }),
          externalCloudInfo: Type.Object(
            {},
            {
              description:
                "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
            },
          ),
          name: Type.String({
            minLength: 1,
            maxLength: 100,
            description: 'Name of the connector.',
          }),
          refreshIntervalS: Type.Optional(
            Type.Integer({
              minimum: 60,
              description:
                "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
            }),
          ),
        },
        {
          additionalProperties: false,
          examples: [
            {
              driverId: 'my-driver-1-id',
              enabled: true,
              externalCloudInfo: {
                extAppId: 'ext-app-id',
                extUserId: 'ext-user-id',
                extUserPassword: 'ext-user-password',
              },
              name: 'driver-name',
              refreshIntervalS: 3600,
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/c2c/v4/connectors/ext-devices/:externalDeviceId',
    tbValidator(
      'param',
      Type.Object({ externalDeviceId: Type.String({ minLength: 1, maxLength: 50 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/c2c/v4/connectors/:connectorId',
    tbValidator(
      'param',
      Type.Object({ connectorId: Type.String({ minLength: 1, maxLength: 50 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/c2c/v4/connectors/:connectorId',
    tbValidator(
      'param',
      Type.Object({ connectorId: Type.String({ minLength: 1, maxLength: 50 }) }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          description: Type.Optional(
            Type.String({ maxLength: 200, description: 'Brief description of the connector.' }),
          ),
          driverId: Type.String({
            minLength: 1,
            maxLength: 50,
            description: 'Identifier of the driver to be used with this connector.',
          }),
          enabled: Type.Boolean({
            description:
              'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
          }),
          externalCloudInfo: Type.Object(
            {},
            {
              description:
                "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
            },
          ),
          name: Type.String({
            minLength: 1,
            maxLength: 100,
            description: 'Name of the connector.',
          }),
          refreshIntervalS: Type.Optional(
            Type.Integer({
              minimum: 60,
              description:
                "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
            }),
          ),
        },
        {
          additionalProperties: false,
          examples: [
            {
              driverId: 'my-driver-1-id',
              enabled: true,
              externalCloudInfo: {
                extAppId: 'ext-app-id',
                extUserId: 'ext-user-id',
                extUserPassword: 'ext-user-password',
              },
              name: 'driver-name',
              refreshIntervalS: 3600,
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/c2c/v4/connectors/:connectorId',
    tbValidator(
      'param',
      Type.Object({ connectorId: Type.String({ minLength: 1, maxLength: 50 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        deleteDevices: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/c2c/v4/connectors/:connectorId/ext-devices',
    tbValidator(
      'param',
      Type.Object({ connectorId: Type.String({ minLength: 1, maxLength: 50 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        pageToken: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/c2c/v4/connectors/:connectorId/ext-devices',
    tbValidator(
      'param',
      Type.Object({ connectorId: Type.String({ minLength: 1, maxLength: 50 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.Object(
          {
            enabled: Type.Optional(
              Type.Boolean({
                description:
                  'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
              }),
            ),
            externalDeviceId: Type.String({ minLength: 1, maxLength: 50 }),
            externalDeviceInfo: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Other extra information related to the external device or shipment ID.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
        { minItems: 1, maxItems: 100 },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/c2c/v4/connectors/:connectorId/ext-devices-batch',
    tbValidator(
      'param',
      Type.Object({ connectorId: Type.String({ minLength: 1, maxLength: 50 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        externalDeviceIds: Type.Optional(
          Type.Array(
            Type.String({
              minLength: 1,
              maxLength: 50,
              description: 'Identifier of the device on the external cloud.',
            }),
            { minItems: 1, maxItems: 100 },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/c2c/v4/connectors/:connectorId/ext-devices/:externalDeviceId',
    tbValidator(
      'param',
      Type.Object({
        connectorId: Type.String({ minLength: 1, maxLength: 50 }),
        externalDeviceId: Type.String({ minLength: 1, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/c2c/v4/drivers',
    tbValidator(
      'query',
      Type.Object({
        pageToken: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/c2c/v4/drivers/:driverId/verify',
    tbValidator(
      'param',
      Type.Object({
        driverId: Type.String({
          minLength: 1,
          maxLength: 50,
          description: 'Identifier of the driver.',
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {},
        {
          description:
            "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/c2c/v4/health', (c) => { throw new Error('Not implemented') })
  .get('/c2c/v4/version', (c) => { throw new Error('Not implemented') })
