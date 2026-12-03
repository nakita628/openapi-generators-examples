import { t, type UnwrapSchema } from 'elysia'

export const ThingsModel = {
  GetThingShadowParams: t.Object({
    thingName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  GetThingShadowQuery: t.Object({
    name: t.Optional(t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 64 })),
  }),
  GetThingShadowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateThingShadowParams: t.Object({
    thingName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  UpdateThingShadowQuery: t.Object({
    name: t.Optional(t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 64 })),
  }),
  UpdateThingShadowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateThingShadowBody: t.Object({
    payload: t.String({ description: 'The state information, in JSON format.' }),
  }),
  DeleteThingShadowParams: t.Object({
    thingName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  DeleteThingShadowQuery: t.Object({
    name: t.Optional(t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 64 })),
  }),
  DeleteThingShadowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ThingsModel = { [k in keyof typeof ThingsModel]: UnwrapSchema<(typeof ThingsModel)[k]> }
