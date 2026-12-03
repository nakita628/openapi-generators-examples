import { t, type UnwrapSchema } from 'elysia'
import { FacilitySchema, ProblemResponseSchema } from '../../components/schemas'

export const FacilitiesModel = {
  facilities_listQuery: t.Object({
    id: t.Optional(t.Array(t.String(), { example: 'id1,id2,id3' })),
    capability_media_type: t.Optional(t.String()),
    capability_speed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    capability_speed__lt: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    capability_speed__lte: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    capability_speed__gt: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    capability_speed__gte: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    organisation_name: t.Optional(t.String()),
    metro_area: t.Optional(t.String()),
    metro_area_network: t.Optional(t.String()),
    address_country: t.Optional(t.String()),
    address_locality: t.Optional(t.String()),
    postal_code: t.Optional(t.String()),
  }),
  facilities_listResponse200: t.Array(FacilitySchema),
  facilities_listResponse400: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/validation-error.html')),
    }),
    t.Unknown(),
  ]),
  facilities_listResponse401: t.Intersect([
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
  facilities_listResponse403: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/permission-denied.html')),
    }),
    t.Unknown(),
  ]),
  facilities_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  facilities_readResponse200: t.Array(FacilitySchema),
  facilities_readResponse401: t.Intersect([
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
  facilities_readResponse403: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/permission-denied.html')),
    }),
    t.Unknown(),
  ]),
  facilities_readResponse404: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/not-found.html')),
    }),
    t.Unknown(),
  ]),
} as const

export type FacilitiesModel = {
  [k in keyof typeof FacilitiesModel]: UnwrapSchema<(typeof FacilitiesModel)[k]>
}
