import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { WirelessDeviceLogOptionSchema, WirelessGatewayLogOptionSchema } from '../components'

export const logLevelsHandler = new Hono()
  .get(
    '/log-levels',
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
    '/log-levels',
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
          DefaultLogLevel: v.pipe(
            v.picklist(['INFO', 'ERROR', 'DISABLED']),
            v.description(
              'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
            ),
          ),
          WirelessDeviceLogOptions: v.pipe(
            v.array(WirelessDeviceLogOptionSchema),
            v.description('The list of wireless device log options.'),
          ),
          WirelessGatewayLogOptions: v.pipe(
            v.array(WirelessGatewayLogOptionSchema),
            v.description('The list of wireless gateway log options.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/log-levels',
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
    '/log-levels/:ResourceIdentifier#resourceType',
    sValidator(
      'param',
      v.object({
        ResourceIdentifier: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description(
            'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
          ),
        ),
      }),
    ),
    sValidator('query', v.object({ resourceType: v.string() })),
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
    '/log-levels/:ResourceIdentifier#resourceType',
    sValidator(
      'param',
      v.object({
        ResourceIdentifier: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description(
            'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
          ),
        ),
      }),
    ),
    sValidator('query', v.object({ resourceType: v.string() })),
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
        LogLevel: v.pipe(
          v.picklist(['INFO', 'ERROR', 'DISABLED']),
          v.description(
            'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/log-levels/:ResourceIdentifier#resourceType',
    sValidator(
      'param',
      v.object({
        ResourceIdentifier: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description(
            'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
          ),
        ),
      }),
    ),
    sValidator('query', v.object({ resourceType: v.string() })),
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
