import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ChannelConnectionSettingsPatchRequestSchema,
  ChannelConnectionSettingsRequestSchema,
  CompletedThirdPartyCallRequestSchema,
  MarkRecordingAsReadyRequestSchema,
  RecordingSettingsPatchRequestSchema,
  RecordingSettingsRequestSchema,
  SettingsPatchRequestSchema,
  SettingsRequestSchema,
} from '../components'

export const crmHandler = new Hono()
  .post(
    '/crm/extensions/calling/2026-09/inbound-call',
    tbValidator('json', CompletedThirdPartyCallRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/extensions/calling/2026-09/recordings/ready',
    tbValidator('json', MarkRecordingAsReadyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/extensions/calling/2026-09/:appId/settings',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/extensions/calling/2026-09/:appId/settings',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/extensions/calling/2026-09/:appId/settings',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/extensions/calling/2026-09/:appId/settings',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SettingsPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/extensions/calling/2026-09/:appId/settings/channel-connection',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/extensions/calling/2026-09/:appId/settings/channel-connection',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ChannelConnectionSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/extensions/calling/2026-09/:appId/settings/channel-connection',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/extensions/calling/2026-09/:appId/settings/channel-connection',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ChannelConnectionSettingsPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/extensions/calling/2026-09/:appId/settings/recording',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/extensions/calling/2026-09/:appId/settings/recording',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', RecordingSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/extensions/calling/2026-09/:appId/settings/recording',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', RecordingSettingsPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
