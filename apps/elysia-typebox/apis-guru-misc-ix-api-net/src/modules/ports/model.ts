import { t, type UnwrapSchema } from 'elysia'
import { PortSchema, ProblemResponseSchema } from '../../components/schemas'

export const PortsModel = {
  ports_listQuery: t.Object({
    id: t.Optional(t.Array(t.String(), { example: 'id1,id2,id3' })),
    state: t.Optional(t.String()),
    state__is_not: t.Optional(t.String()),
    media_type: t.Optional(t.String()),
    pop: t.Optional(t.String()),
    name: t.Optional(t.String()),
    external_ref: t.Optional(t.String()),
    device: t.Optional(t.String()),
    speed: t.Optional(t.String()),
    connection: t.Optional(t.String()),
  }),
  ports_listResponse200: t.Array(PortSchema),
  ports_listResponse400: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/validation-error.html')),
    }),
    t.Unknown(),
  ]),
  ports_listResponse401: t.Intersect([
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
  ports_listResponse403: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/permission-denied.html')),
    }),
    t.Unknown(),
  ]),
  ports_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  ports_readResponse401: t.Intersect([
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
  ports_readResponse403: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/permission-denied.html')),
    }),
    t.Unknown(),
  ]),
  ports_readResponse404: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/not-found.html')),
    }),
    t.Unknown(),
  ]),
} as const

export type PortsModel = { [k in keyof typeof PortsModel]: UnwrapSchema<(typeof PortsModel)[k]> }
