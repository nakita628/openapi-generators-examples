import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SemtechGnssConfigurationSchema } from '../components'

export const positionConfigurationsHandler = new Hono()
  .get(
    '/position-configurations/:ResourceIdentifier#resourceType',
    tbValidator(
      'param',
      Type.Object({
        ResourceIdentifier: Type.String({
          pattern: '[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        resourceType: Type.Union([Type.Literal('WirelessDevice'), Type.Literal('WirelessGateway')]),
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
  .put(
    '/position-configurations/:ResourceIdentifier#resourceType',
    tbValidator(
      'param',
      Type.Object({
        ResourceIdentifier: Type.String({
          pattern: '[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        resourceType: Type.Union([Type.Literal('WirelessDevice'), Type.Literal('WirelessGateway')]),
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
    tbValidator(
      'json',
      Type.Object({
        Solvers: Type.Optional(
          Type.Object(
            {
              SemtechGnss: Type.Optional(
                Type.Intersect([
                  SemtechGnssConfigurationSchema,
                  Type.Any({ description: 'The Semtech GNSS solver configuration object.' }),
                ]),
              ),
            },
            { description: 'The wrapper for position solver configurations.' },
          ),
        ),
        Destination: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9-_]+',
            maxLength: 128,
            description:
              "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/position-configurations',
    tbValidator(
      'query',
      Type.Object({
        resourceType: Type.Optional(
          Type.Union([Type.Literal('WirelessDevice'), Type.Literal('WirelessGateway')]),
        ),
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
        nextToken: Type.Optional(Type.String({ maxLength: 4096 })),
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
