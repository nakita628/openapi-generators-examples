import { t, type UnwrapSchema } from 'elysia'
import { DeviceSchema, ProblemResponseSchema } from '../../components/schemas'

export const DevicesModel = {
  devices_listQuery: t.Object({
    id: t.Optional(t.Array(t.String(), { example: 'id1,id2,id3' })),
    name: t.Optional(t.String()),
    capability_media_type: t.Optional(t.String()),
    capability_speed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    capability_speed__lt: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    capability_speed__lte: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    capability_speed__gt: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    capability_speed__gte: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    facility: t.Optional(t.String()),
    pop: t.Optional(t.String()),
    metro_area_network: t.Optional(t.String()),
  }),
  devices_listResponse200: t.Array(DeviceSchema),
  devices_listResponse400: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/validation-error.html')),
    }),
    t.Unknown(),
  ]),
  devices_listResponse401: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(
        t.UnionEnum(
          [
            'https://errors.ix-api.net/v2/authentication-error.html',
            'https://errors.ix-api.net/v2/signature-expired.html',
          ],
          { default: undefined },
        ),
      ),
    }),
    t.Unknown(),
  ]),
  devices_listResponse403: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/permission-denied.html')),
    }),
    t.Unknown(),
  ]),
  devices_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  devices_readResponse401: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(
        t.UnionEnum(
          [
            'https://errors.ix-api.net/v2/authentication-error.html',
            'https://errors.ix-api.net/v2/signature-expired.html',
          ],
          { default: undefined },
        ),
      ),
    }),
    t.Unknown(),
  ]),
  devices_readResponse403: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/permission-denied.html')),
    }),
    t.Unknown(),
  ]),
  devices_readResponse404: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/not-found.html')),
    }),
    t.Unknown(),
  ]),
} as const

export type DevicesModel = {
  [k in keyof typeof DevicesModel]: UnwrapSchema<(typeof DevicesModel)[k]>
}
