import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TagSchema,
  RfRegionSchema,
  GatewayEuiSchema,
  JoinEuiFiltersSchema,
  NetIdFiltersSchema,
  SubBandsSchema,
  BeaconingSchema,
  GatewayMaxEirpSchema,
  JoinEuiRangeSchema,
  NetIdSchema,
} from '../components'

export const wirelessGatewaysHandler = new Hono()
  .get(
    '/wireless-gateways/:Id/certificate',
    tbValidator('param', Type.Object({ Id: Type.String({ maxLength: 256 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wireless-gateways/:Id/certificate',
    tbValidator('param', Type.Object({ Id: Type.String({ maxLength: 256 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        IotCertificateId: Type.String({
          minLength: 1,
          maxLength: 4096,
          description: 'The ID of the certificate to associate with the wireless gateway.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wireless-gateways/:Id/certificate',
    tbValidator('param', Type.Object({ Id: Type.String({ maxLength: 256 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wireless-gateways/:Id/thing',
    tbValidator('param', Type.Object({ Id: Type.String({ maxLength: 256 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ThingArn: Type.String({
          description: 'The ARN of the thing to associate with the wireless gateway.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wireless-gateways/:Id/thing',
    tbValidator('param', Type.Object({ Id: Type.String({ maxLength: 256 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wireless-gateways',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String({ maxLength: 4096 })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wireless-gateways',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.Optional(
          Type.String({ maxLength: 256, description: 'The name of the new resource.' }),
        ),
        Description: Type.Optional(
          Type.String({ maxLength: 2048, description: 'The description of the new resource.' }),
        ),
        LoRaWAN: Type.Object(
          {
            GatewayEui: Type.Optional(
              Type.Intersect([
                GatewayEuiSchema,
                Type.Any({ description: "The gateway's EUI value." }),
              ]),
            ),
            RfRegion: Type.Optional(
              Type.Intersect([
                RfRegionSchema,
                Type.Any({ description: 'The frequency band (RFRegion) value.' }),
              ]),
            ),
            JoinEuiFilters: Type.Optional(JoinEuiFiltersSchema),
            NetIdFilters: Type.Optional(NetIdFiltersSchema),
            SubBands: Type.Optional(SubBandsSchema),
            Beaconing: Type.Optional(
              Type.Intersect([
                BeaconingSchema,
                Type.Any({
                  description:
                    'Beaconing object information, which consists of the data rate and frequency parameters.',
                }),
              ]),
            ),
            MaxEirp: Type.Optional(
              Type.Intersect([
                GatewayMaxEirpSchema,
                Type.Any({ description: 'The MaxEIRP value.' }),
              ]),
            ),
          },
          { description: 'LoRaWANGateway object.' },
        ),
        Tags: Type.Optional(
          Type.Array(TagSchema, {
            minItems: 0,
            maxItems: 200,
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          }),
        ),
        ClientRequestToken: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9-_]+$',
            minLength: 1,
            maxLength: 64,
            description:
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wireless-gateways/:Id/tasks',
    tbValidator('param', Type.Object({ Id: Type.String({ maxLength: 256 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wireless-gateways/:Id/tasks',
    tbValidator('param', Type.Object({ Id: Type.String({ maxLength: 256 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        WirelessGatewayTaskDefinitionId: Type.String({
          pattern: '[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}',
          maxLength: 36,
          description: 'The ID of the WirelessGatewayTaskDefinition.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wireless-gateways/:Id/tasks',
    tbValidator('param', Type.Object({ Id: Type.String({ maxLength: 256 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wireless-gateways/:Id',
    tbValidator('param', Type.Object({ Id: Type.String({ maxLength: 256 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/wireless-gateways/:Id',
    tbValidator('param', Type.Object({ Id: Type.String({ maxLength: 256 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.Optional(
          Type.String({ maxLength: 256, description: 'The new name of the resource.' }),
        ),
        Description: Type.Optional(
          Type.String({ maxLength: 2048, description: 'The description of the new resource.' }),
        ),
        JoinEuiFilters: Type.Optional(
          Type.Array(JoinEuiRangeSchema, {
            minItems: 0,
            maxItems: 3,
            description: 'A list of JoinEuiRange used by LoRa gateways to filter LoRa frames.',
          }),
        ),
        NetIdFilters: Type.Optional(
          Type.Array(NetIdSchema, {
            minItems: 0,
            maxItems: 10,
            description:
              'A list of NetId values that are used by LoRa gateways to filter the uplink frames.',
          }),
        ),
        MaxEirp: Type.Optional(
          Type.Number({ minimum: 0, maximum: 30, description: 'The MaxEIRP value.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wireless-gateways/:Identifier#identifierType',
    tbValidator('param', Type.Object({ Identifier: Type.String({ maxLength: 256 }) })),
    tbValidator(
      'query',
      Type.Object({
        identifierType: Type.Union([
          Type.Literal('GatewayEui'),
          Type.Literal('WirelessGatewayId'),
          Type.Literal('ThingName'),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wireless-gateways/:Id/firmware-information',
    tbValidator('param', Type.Object({ Id: Type.String({ maxLength: 256 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wireless-gateways/:Id/statistics',
    tbValidator('param', Type.Object({ Id: Type.String({ maxLength: 256 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
