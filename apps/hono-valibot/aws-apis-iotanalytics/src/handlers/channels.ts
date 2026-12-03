import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ServiceManagedChannelS3StorageSchema,
  CustomerManagedChannelS3StorageSchema,
  UnlimitedRetentionPeriodSchema,
  RetentionPeriodInDaysSchema,
  TagSchema,
} from '../components'

export const channelsHandler = new Hono()
  .get(
    '/channels',
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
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
    '/channels',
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
        channelName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('The name of the channel.'),
        ),
        channelStorage: v.optional(
          v.pipe(
            v.partial(
              v.object({
                serviceManagedS3: v.intersect([
                  ServiceManagedChannelS3StorageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "Used to store channel data in an S3 bucket managed by IoT Analytics. You can't change the choice of S3 storage after the data store is created.",
                    ),
                  ),
                ]),
                customerManagedS3: v.intersect([
                  CustomerManagedChannelS3StorageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "Used to store channel data in an S3 bucket that you manage. If customer managed storage is selected, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of S3 storage after the data store is created.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              "Where channel data is stored. You may choose one of <code>serviceManagedS3</code>, <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. This can't be changed after creation of the channel.",
            ),
          ),
        ),
        retentionPeriod: v.optional(
          v.pipe(
            v.partial(
              v.object({
                unlimited: v.intersect([
                  UnlimitedRetentionPeriodSchema,
                  v.pipe(v.any(), v.description('If true, message data is kept indefinitely.')),
                ]),
                numberOfDays: v.intersect([
                  RetentionPeriodInDaysSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('How long, in days, message data is kept.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
            v.description('Metadata which can be used to manage the channel.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channelName',
    sValidator(
      'param',
      v.object({
        channelName: v.pipe(
          v.string(),
          v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          includeStatistics: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
  .put(
    '/channels/:channelName',
    sValidator(
      'param',
      v.object({
        channelName: v.pipe(
          v.string(),
          v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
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
          channelStorage: v.pipe(
            v.partial(
              v.object({
                serviceManagedS3: v.intersect([
                  ServiceManagedChannelS3StorageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "Used to store channel data in an S3 bucket managed by IoT Analytics. You can't change the choice of S3 storage after the data store is created.",
                    ),
                  ),
                ]),
                customerManagedS3: v.intersect([
                  CustomerManagedChannelS3StorageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "Used to store channel data in an S3 bucket that you manage. If customer managed storage is selected, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of S3 storage after the data store is created.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              "Where channel data is stored. You may choose one of <code>serviceManagedS3</code>, <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. This can't be changed after creation of the channel.",
            ),
          ),
          retentionPeriod: v.pipe(
            v.partial(
              v.object({
                unlimited: v.intersect([
                  UnlimitedRetentionPeriodSchema,
                  v.pipe(v.any(), v.description('If true, message data is kept indefinitely.')),
                ]),
                numberOfDays: v.intersect([
                  RetentionPeriodInDaysSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('How long, in days, message data is kept.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:channelName',
    sValidator(
      'param',
      v.object({
        channelName: v.pipe(
          v.string(),
          v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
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
    '/channels/:channelName/sample',
    sValidator(
      'param',
      v.object({
        channelName: v.pipe(
          v.string(),
          v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxMessages: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(10),
          ),
          startTime: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endTime: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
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
