import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  TagSchema,
  PingSlotPeriodSchema,
  SupportedRfRegionSchema,
  DlClassSchema,
  LoRaWANMulticastMetadataSchema,
  DlDrSchema,
  DlFreqSchema,
  SessionStartTimeTimestampSchema,
  SessionTimeoutSchema,
} from '../components'

export const multicastGroupsHandler = new Hono()
  .put(
    '/multicast-groups/:Id/wireless-device',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
      }),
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
      v.object({
        WirelessDeviceId: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/multicast-groups/:Id/session',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
      }),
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
    '/multicast-groups/:Id/session',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
      }),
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
      v.object({
        LoRaWAN: v.pipe(
          v.partial(
            v.object({
              DlDr: DlDrSchema,
              DlFreq: DlFreqSchema,
              SessionStartTime: SessionStartTimeTimestampSchema,
              SessionTimeout: SessionTimeoutSchema,
              PingSlotPeriod: v.intersect([
                PingSlotPeriodSchema,
                v.pipe(v.any(), v.description('The PingSlotPeriod value.')),
              ]),
            }),
          ),
          v.description('The LoRaWAN information used with the multicast session.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/multicast-groups/:Id/session',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
      }),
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
  .get(
    '/multicast-groups',
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.maxCodePoints(4096)),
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
  .post(
    '/multicast-groups',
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
      v.object({
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The name of the multicast group.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
        ),
        LoRaWAN: v.pipe(
          v.partial(v.object({ RfRegion: SupportedRfRegionSchema, DlClass: DlClassSchema })),
          v.description('The LoRaWAN information that is to be used with the multicast group.'),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/multicast-groups/:Id',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
      }),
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
  .delete(
    '/multicast-groups/:Id',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
      }),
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
  .patch(
    '/multicast-groups/:Id',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
      }),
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
          Name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The name of the multicast group.'),
          ),
          Description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
          LoRaWAN: v.pipe(
            v.partial(v.object({ RfRegion: SupportedRfRegionSchema, DlClass: DlClassSchema })),
            v.description('The LoRaWAN information that is to be used with the multicast group.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/multicast-groups/:Id/wireless-devices/:WirelessDeviceId',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
        WirelessDeviceId: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
      }),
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
  .post(
    '/multicast-groups/:Id/data',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
      }),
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
      v.object({
        PayloadData: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
            v.maxCodePoints(2048),
          ),
          v.description('The binary to be sent to the end device, encoded in base64.'),
        ),
        WirelessMetadata: v.pipe(
          v.partial(v.object({ LoRaWAN: LoRaWANMulticastMetadataSchema })),
          v.description('Wireless metadata that is to be sent to multicast group.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/multicast-groups/:Id/bulk',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
      }),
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
          QueryString: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(4096)),
            v.description(
              'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
            ),
          ),
          Tags: v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/multicast-groups/:Id/bulk',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
      }),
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
          QueryString: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(4096)),
            v.description(
              'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
            ),
          ),
          Tags: v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
