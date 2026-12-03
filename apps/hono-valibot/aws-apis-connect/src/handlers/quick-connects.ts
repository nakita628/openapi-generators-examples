import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  TagValueSchema,
  QuickConnectTypeSchema,
  UserQuickConnectConfigSchema,
  QueueQuickConnectConfigSchema,
  PhoneNumberQuickConnectConfigSchema,
} from '../components'

export const quickConnectsHandler = new Hono()
  .get(
    '/quick-connects/:InstanceId',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          QuickConnectTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(QuickConnectTypeSchema),
            v.maxLength(3),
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
  .put(
    '/quick-connects/:InstanceId',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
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
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description('The name of the quick connect.'),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
            v.description('The description of the quick connect.'),
          ),
        ),
        QuickConnectConfig: v.pipe(
          v.partial(
            v.object({
              QuickConnectType: v.intersect([
                QuickConnectTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE). ',
                  ),
                ),
              ]),
              UserConfig: v.intersect([
                UserQuickConnectConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The user configuration. This is required only if QuickConnectType is USER.',
                  ),
                ),
              ]),
              QueueConfig: v.intersect([
                QueueQuickConnectConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The queue configuration. This is required only if QuickConnectType is QUEUE.',
                  ),
                ),
              ]),
              PhoneConfig: v.intersect([
                PhoneNumberQuickConnectConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The phone configuration. This is required only if QuickConnectType is PHONE_NUMBER.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Contains configuration settings for a quick connect.'),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quick-connects/:InstanceId/:QuickConnectId',
    sValidator(
      'param',
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        QuickConnectId: v.string(),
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
    '/quick-connects/:InstanceId/:QuickConnectId',
    sValidator(
      'param',
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        QuickConnectId: v.string(),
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
    '/quick-connects/:InstanceId/:QuickConnectId/config',
    sValidator(
      'param',
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        QuickConnectId: v.string(),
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
        QuickConnectConfig: v.pipe(
          v.partial(
            v.object({
              QuickConnectType: v.intersect([
                QuickConnectTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE). ',
                  ),
                ),
              ]),
              UserConfig: v.intersect([
                UserQuickConnectConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The user configuration. This is required only if QuickConnectType is USER.',
                  ),
                ),
              ]),
              QueueConfig: v.intersect([
                QueueQuickConnectConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The queue configuration. This is required only if QuickConnectType is QUEUE.',
                  ),
                ),
              ]),
              PhoneConfig: v.intersect([
                PhoneNumberQuickConnectConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The phone configuration. This is required only if QuickConnectType is PHONE_NUMBER.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Contains configuration settings for a quick connect.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quick-connects/:InstanceId/:QuickConnectId/name',
    sValidator(
      'param',
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        QuickConnectId: v.string(),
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
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
            v.description('The name of the quick connect.'),
          ),
          Description: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)),
            v.description('The description of the quick connect.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
