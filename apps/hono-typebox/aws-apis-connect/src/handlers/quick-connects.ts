import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        QuickConnectTypes: Type.Optional(Type.Array(QuickConnectTypeSchema, { maxItems: 3 })),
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
  .put(
    '/quick-connects/:InstanceId',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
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
        Name: Type.String({
          minLength: 1,
          maxLength: 127,
          description: 'The name of the quick connect.',
        }),
        Description: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 250,
            description: 'The description of the quick connect.',
          }),
        ),
        QuickConnectConfig: Type.Object(
          {
            QuickConnectType: Type.Optional(
              Type.Intersect([
                QuickConnectTypeSchema,
                Type.Any({
                  description:
                    'The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE). ',
                }),
              ]),
            ),
            UserConfig: Type.Optional(
              Type.Intersect([
                UserQuickConnectConfigSchema,
                Type.Any({
                  description:
                    'The user configuration. This is required only if QuickConnectType is USER.',
                }),
              ]),
            ),
            QueueConfig: Type.Optional(
              Type.Intersect([
                QueueQuickConnectConfigSchema,
                Type.Any({
                  description:
                    'The queue configuration. This is required only if QuickConnectType is QUEUE.',
                }),
              ]),
            ),
            PhoneConfig: Type.Optional(
              Type.Intersect([
                PhoneNumberQuickConnectConfigSchema,
                Type.Any({
                  description:
                    'The phone configuration. This is required only if QuickConnectType is PHONE_NUMBER.',
                }),
              ]),
            ),
          },
          { description: 'Contains configuration settings for a quick connect.' },
        ),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quick-connects/:InstanceId/:QuickConnectId',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        QuickConnectId: Type.String(),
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
  .delete(
    '/quick-connects/:InstanceId/:QuickConnectId',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        QuickConnectId: Type.String(),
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
    '/quick-connects/:InstanceId/:QuickConnectId/config',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        QuickConnectId: Type.String(),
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
        QuickConnectConfig: Type.Object(
          {
            QuickConnectType: Type.Optional(
              Type.Intersect([
                QuickConnectTypeSchema,
                Type.Any({
                  description:
                    'The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE). ',
                }),
              ]),
            ),
            UserConfig: Type.Optional(
              Type.Intersect([
                UserQuickConnectConfigSchema,
                Type.Any({
                  description:
                    'The user configuration. This is required only if QuickConnectType is USER.',
                }),
              ]),
            ),
            QueueConfig: Type.Optional(
              Type.Intersect([
                QueueQuickConnectConfigSchema,
                Type.Any({
                  description:
                    'The queue configuration. This is required only if QuickConnectType is QUEUE.',
                }),
              ]),
            ),
            PhoneConfig: Type.Optional(
              Type.Intersect([
                PhoneNumberQuickConnectConfigSchema,
                Type.Any({
                  description:
                    'The phone configuration. This is required only if QuickConnectType is PHONE_NUMBER.',
                }),
              ]),
            ),
          },
          { description: 'Contains configuration settings for a quick connect.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quick-connects/:InstanceId/:QuickConnectId/name',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        QuickConnectId: Type.String(),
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
        Name: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 127,
            description: 'The name of the quick connect.',
          }),
        ),
        Description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 250,
            description: 'The description of the quick connect.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
