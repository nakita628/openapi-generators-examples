import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SemtechGnssConfigurationSchema } from '../components'

export const positionConfigurationsHandler = new Hono()
  .get(
    '/position-configurations/:ResourceIdentifier#resourceType',
    sValidator(
      'param',
      v.object({
        ResourceIdentifier: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({ resourceType: v.picklist(['WirelessDevice', 'WirelessGateway']) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/position-configurations/:ResourceIdentifier#resourceType',
    sValidator(
      'param',
      v.object({
        ResourceIdentifier: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({ resourceType: v.picklist(['WirelessDevice', 'WirelessGateway']) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Solvers: v.pipe(
            v.partial(
              v.object({
                SemtechGnss: v.intersect([
                  SemtechGnssConfigurationSchema,
                  v.pipe(v.any(), v.description('The Semtech GNSS solver configuration object.')),
                ]),
              }),
            ),
            v.description('The wrapper for position solver configurations.'),
          ),
          Destination: v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
            v.description(
              "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/position-configurations',
    sValidator(
      'query',
      v.partial(
        v.object({
          resourceType: v.picklist(['WirelessDevice', 'WirelessGateway']),
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
          nextToken: v.pipe(v.string(), v.maxCodePoints(4096)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
