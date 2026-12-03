import { t, type UnwrapSchema } from 'elysia'
import {
  AddMediaIntentHandlingInvocationSchema,
  AddMediaIntentHandlingInvocationResponseSchema,
  PlayMediaIntentHandlingInvocationSchema,
  PlayMediaIntentHandlingInvocationResponseSchema,
  UpdateMediaAffinityIntentHandlingInvocationSchema,
  UpdateMediaAffinityIntentHandlingInvocationResponseSchema,
} from '../../components/schemas'

export const IntentModel = {
  addMediaIntentHandlingHeaders: t.Object({
    'x-applecloudextension-session-id': t.String({ minLength: 1, maxLength: 128 }),
    'x-applecloudextension-retry-count': t.Optional(t.Number({ format: 'uint32', minimum: 1 })),
    'request-timeout': t.Number({ format: 'uint32', minimum: 1 }),
    'user-agent': t.String({
      pattern: 'AppleCloudExtension/([0-9]+\\.[0-9]+\\.[0-9]+) *.*',
      maxLength: 250,
    }),
    'accept-language': t.String(),
  }),
  addMediaIntentHandlingBody: t.Array(AddMediaIntentHandlingInvocationSchema),
  addMediaIntentHandlingResponse200: t.Array(AddMediaIntentHandlingInvocationResponseSchema),
  playMediaIntentHandlingHeaders: t.Object({
    'x-applecloudextension-session-id': t.String({ minLength: 1, maxLength: 128 }),
    'x-applecloudextension-retry-count': t.Optional(t.Number({ format: 'uint32', minimum: 1 })),
    'request-timeout': t.Number({ format: 'uint32', minimum: 1 }),
    'user-agent': t.String({
      pattern: 'AppleCloudExtension/([0-9]+\\.[0-9]+\\.[0-9]+) *.*',
      maxLength: 250,
    }),
    'accept-language': t.String(),
  }),
  playMediaIntentHandlingBody: t.Array(PlayMediaIntentHandlingInvocationSchema),
  playMediaIntentHandlingResponse200: t.Array(PlayMediaIntentHandlingInvocationResponseSchema),
  updateMediaAffinityIntentHandlingHeaders: t.Object({
    'x-applecloudextension-session-id': t.String({ minLength: 1, maxLength: 128 }),
    'x-applecloudextension-retry-count': t.Optional(t.Number({ format: 'uint32', minimum: 1 })),
    'request-timeout': t.Number({ format: 'uint32', minimum: 1 }),
    'user-agent': t.String({
      pattern: 'AppleCloudExtension/([0-9]+\\.[0-9]+\\.[0-9]+) *.*',
      maxLength: 250,
    }),
    'accept-language': t.String(),
  }),
  updateMediaAffinityIntentHandlingBody: t.Array(UpdateMediaAffinityIntentHandlingInvocationSchema),
  updateMediaAffinityIntentHandlingResponse200: t.Array(
    UpdateMediaAffinityIntentHandlingInvocationResponseSchema,
  ),
} as const

export type IntentModel = { [k in keyof typeof IntentModel]: UnwrapSchema<(typeof IntentModel)[k]> }
